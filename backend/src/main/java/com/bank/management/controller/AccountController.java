package com.bank.management.controller;

import com.bank.management.dto.TransactionRequest;
import com.bank.management.dto.TransferRequest;
import com.bank.management.model.Account;
import com.bank.management.model.Transaction;
import com.bank.management.service.AccountService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/account")
public class AccountController {
    private final AccountService accountService;

    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    @GetMapping("/me")
    public ResponseEntity<Account> me(Authentication authentication) {
        return ResponseEntity.ok(accountService.getAccount(authentication.getName()));
    }

    @PostMapping("/deposit")
    public ResponseEntity<Account> deposit(Authentication authentication, @RequestBody TransactionRequest request) {
        return ResponseEntity.ok(accountService.deposit(authentication.getName(), request));
    }

    @PostMapping("/withdraw")
    public ResponseEntity<Account> withdraw(Authentication authentication, @RequestBody TransactionRequest request) {
        return ResponseEntity.ok(accountService.withdraw(authentication.getName(), request));
    }

    @PostMapping("/transfer")
    public ResponseEntity<Account> transfer(Authentication authentication, @RequestBody TransferRequest request) {
        return ResponseEntity.ok(accountService.transfer(authentication.getName(), request));
    }

    @GetMapping("/transactions")
    public ResponseEntity<List<Transaction>> transactions(Authentication authentication) {
        return ResponseEntity.ok(accountService.getTransactions(authentication.getName()));
    }
}
